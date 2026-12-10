"""Run BT3 independently from BT1. Run Train selection before opening Test."""
import argparse
import json
import logging
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cases = (ROOT.parent / "Dataset_vowels", ROOT.parent.parent / "Dataset_vowels")
    parser.add_argument("--data", type=Path, default=next((p for p in cases if p.is_dir()), cases[0]))
    parser.add_argument("--phase", choices=("train", "test", "figures", "all"), default="all")
    parser.add_argument("--workers", type=int, default=4)
    args = parser.parse_args()
    config = json.loads((ROOT / "config.json").read_text())
    results = ROOT / "results"
    models = ROOT / "models"
    results.mkdir(exist_ok=True)
    models.mkdir(exist_ok=True)
    logging.getLogger("hmmlearn.base").setLevel(logging.ERROR)
    from src import evaluation as ev
    train = ev.read(args.data, "Train", config)
    if args.phase in ("train", "all"):
        ev.selection(train, config, results, args.workers)
    if args.phase == "train":
        return
    lock = json.loads((results / "locked.json").read_text())
    if lock["config"] != config or lock["train_sha256"] != ev.signature(train):
        raise ValueError("Train hoặc cấu hình đã đổi kể từ lúc khóa. Chạy lại phase train trước.")
    test = ev.read(args.data, "Test", config)
    if args.phase != "figures":
        ev.final(train, test, lock["spec"], config, results, models)
    else:
        previous = json.loads((results / "dataset.json").read_text())
        if ev.signature(test) != previous["test"]["sha256"]:
            raise ValueError("Test đã đổi kể từ lúc tạo báo cáo. Chạy phase test trước.")
    from src.visualization import all_figures
    all_figures(ROOT, train, test, lock)
    from scripts.generate_excalidraw import generate
    generate(ROOT)
    from scripts.write_report import main as write_report
    write_report()
    scores = json.loads((results / "metrics.json").read_text())
    print({key: (r["correct"], r["total"]) for key, r in scores.items()}, flush=True)


if __name__ == "__main__":
    main()
