# Cài đặt Windows

Dùng [Python 3.11 x64](https://www.python.org/downloads/windows/) và [Blender 5.3.x](https://www.blender.org/download/). Giải nén vào thư mục ngắn có quyền ghi. Mở PowerShell ở thư mục chứa Setup.bat. Chạy Doctor.bat trước cài để đọc chẩn đoán. Chạy Setup.bat rồi Doctor.bat và QuickStart.bat. Setup tạo .venv và thư mục làm việc, có thể chạy lại. Không cài phần mềm hệ thống.

Blender được chọn qua --blender ở lần gọi đó, V3_BLENDER, trường blender trong GameAssetsV3/Config/local.json, PATH rồi thư mục cài chuẩn. Ví dụ cho một phiên PowerShell khi Blender nằm ngoài PATH và đã có wheel Pillow 12.3.0 đúng kiến trúc trong wheels.

~~~powershell
$env:V3_BLENDER = (Resolve-Path 'C:\Apps\Blender\blender.exe').Path
$env:STUDIO_WHEELHOUSE = (Resolve-Path '.\wheels').Path
.\Setup.bat
.\Doctor.bat
~~~

Nếu không có wheel, bỏ dòng STUDIO_WHEELHOUSE để pip tải gói. NumPy nằm trong Blender. Chỉ các chức năng nâng cao cần FAST_CC trỏ tới gcc.exe hoặc clang.exe và FFmpeg cho video.
