"""
Lexilingala - render PDF pages 63+ for OCR (PyMuPDF).
Does not APPLY DB. Writes PNGs + optional tesseract if available.

Usage:
  py scripts/lingala-pdf-render-pages.py --from 63 --to 70
"""
import argparse
import json
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

try:
    import fitz  # PyMuPDF
except ImportError:
    sys.exit("pip install pymupdf")

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PDF = ROOT / "grammaire-vocabulaire-lingala-francais.pdf"
OUT = ROOT / "data" / "lingala-import" / "ocr-pages"
VOCAB_START = 63


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf", type=Path, default=DEFAULT_PDF)
    ap.add_argument("--from", dest="frm", type=int, default=VOCAB_START)
    ap.add_argument("--to", type=int, default=VOCAB_START + 7)
    ap.add_argument("--dpi", type=int, default=200)
    args = ap.parse_args()

    if args.frm < VOCAB_START:
        sys.exit(f"--from must be >= {VOCAB_START}")
    if not args.pdf.exists():
        sys.exit(f"PDF missing: {args.pdf}")

    OUT.mkdir(parents=True, exist_ok=True)
    doc = fitz.open(args.pdf)
    n = doc.page_count
    # PDF page index 0-based; "page 63" = index 62
    results = []
    tess = shutil.which("tesseract")

    for p in range(args.frm, min(args.to, n) + 1):
        idx = p - 1
        page = doc[idx]
        text_native = (page.get_text("text") or "").strip()
        zoom = args.dpi / 72.0
        mat = fitz.Matrix(zoom, zoom)
        pix = page.get_pixmap(matrix=mat, alpha=False)
        png = OUT / f"page-{p:03d}.png"
        pix.save(str(png))

        ocr_text = ""
        if tess:
            try:
                r = subprocess.run(
                    [tess, str(png), "stdout", "-l", "fra+eng", "--psm", "6"],
                    capture_output=True,
                    text=True,
                    timeout=120,
                )
                ocr_text = (r.stdout or "").strip()
            except Exception as e:
                ocr_text = f"[ocr error] {e}"

        txt_path = OUT / f"page-{p:03d}.txt"
        body = ocr_text if ocr_text else text_native
        txt_path.write_text(body, encoding="utf-8")

        results.append(
            {
                "page": p,
                "png": str(png),
                "native_chars": len(text_native),
                "ocr_chars": len(ocr_text),
                "tesseract": bool(tess),
            }
        )
        print(f"page {p}: native={len(text_native)} ocr={len(ocr_text)} → {png.name}")

    report = {
        "product": "lexilingala",
        "pdf": str(args.pdf),
        "range": {"from": args.frm, "to": args.to},
        "pages": results,
        "tesseract_available": bool(tess),
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "next": [
            "Install tesseract if ocr_chars=0",
            "Parse LN+FR lines → JSON candidats",
            "EN/PT proposals + pending admin (local dry-run)",
        ],
    }
    out_json = ROOT / "data" / "lingala-import" / "ocr-render-report.json"
    out_json.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({"report": str(out_json), "tesseract": bool(tess)}, indent=2))


if __name__ == "__main__":
    main()
