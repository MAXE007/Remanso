from pathlib import Path
from PIL import Image, ImageOps

ORIGINALES = Path("originales")
SALIDA = Path("public/img")
SALIDA.mkdir(parents=True, exist_ok=True)

for foto in ORIGINALES.glob("*.jpg"):
    im = ImageOps.exif_transpose(Image.open(foto))  # respeta la rotación de la cámara
    lado = 2400 if foto.name.startswith("hero") else 1400
    im.thumbnail((lado, lado), Image.LANCZOS)
    destino = SALIDA / foto.name
    im.save(destino, "JPEG", quality=85, optimize=True, progressive=True)
    print(foto.name, im.size, f"{destino.stat().st_size // 1024} KB")