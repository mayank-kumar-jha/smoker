"""Create deployable static files and a separate editable source bundle."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
output = root / 'output'
local_wp_data = root / 'wordpress' / 'smokers-content' / 'data' / 'local'


def is_package_file(file):
    return file.is_file() and not file.is_relative_to(local_wp_data)


with ZipFile(output / 'smokers-production.zip', 'w', ZIP_DEFLATED) as archive:
    for file in sorted((output / 'production-site').rglob('*')):
        if file.is_file():
            archive.write(file, file.relative_to(output / 'production-site'))
with ZipFile(output / 'smokers-source.zip', 'w', ZIP_DEFLATED) as archive:
    for directory in ['site', 'seo', 'scripts', 'tests', 'src', 'docs', 'components', 'wordpress', '.github']:
        for file in sorted((root / directory).rglob('*')):
            if is_package_file(file):
                archive.write(file, file.relative_to(root))
    for name in ['README.md', '.gitignore', 'package.json', 'package-lock.json', 'tsconfig.json', 'build-site.cjs', 'build.cjs', 'serve.cjs']:
        file = root / name
        if file.exists():
            archive.write(file, name)
for name in ['smokers-theme', 'smokers-content']:
    folder = root / 'wordpress' / name
    with ZipFile(output / (name + '.zip'), 'w', ZIP_DEFLATED) as archive:
        for file in sorted(folder.rglob('*')):
            if is_package_file(file):
                archive.write(file, file.relative_to(root / 'wordpress'))
print('Created static, source, WordPress theme and content-plugin packages')
