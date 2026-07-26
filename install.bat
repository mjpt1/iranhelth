@echo off
cd /d "%~dp0"
echo === IranHealth - نصب وابستگی‌ها ===
echo.

if exist node_modules (
  echo حذف node_modules قدیمی...
  rmdir /s /q node_modules 2>nul
)

if exist package-lock.json del /f package-lock.json

echo.
echo در حال نصب... (ممکن است ۵ تا ۱۰ دقیقه طول بکشد)
echo.
call npm install
if errorlevel 1 (
  echo.
  echo ❌ نصب ناموفق بود. دوباره تلاش کنید.
  pause
  exit /b 1
)

echo.
echo ✅ نصب با موفقیت انجام شد!
echo.
echo برای اجرا: npm run dev
echo آدرس پنل: http://localhost:8000/panel
echo.
pause
