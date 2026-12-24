@echo off
chcp 65001 >nul
title Day Ma Nguon Quan Ly Tai & Thong Gio v5.7 Len GitHub
echo ====================================================================
echo   DAY DU AN ANDROID v5.7 LEN GITHUB (QUAN LY TAI + THONG GIO QR)
echo ====================================================================
echo.

if not exist "app\build.gradle.kts" (
    echo [LOI] Khong tim thay tep du an! Hay giai nen vao 1 thu muc rieng roi chay lai.
    pause
    exit /b 1
)

for %%I in (.) do set "CUR_DIR_NAME=%%~nxI"
if /I "%CUR_DIR_NAME%"=="Downloads" (
    echo [CANH BAO AN TOAN] Ban dang giai nen truc tiep ra thu muc Downloads!
    echo Hay tao 1 thu muc rieng ^(VD: D:\QuanLyTaiV5^) roi giai nen vao do.
    pause
    exit /b 1
)
if /I "%CUR_DIR_NAME%"=="Desktop" (
    echo [CANH BAO AN TOAN] Khong nen giai nen truc tiep ra Desktop!
    echo Hay tao 1 thu muc rieng ^(VD: D:\QuanLyTaiV5^) roi giai nen vao do.
    pause
    exit /b 1
)

where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [LOI] May tinh chua cai Git!
    pause
    exit /b 1
)

set "DEFAULT_REPO=https://github.com/giaosuto12345/ThongGio-ThoiTiet.git"
set /p "REPO_URL=Dan link kho GitHub (Enter de dung mac dinh %DEFAULT_REPO%): "
if "%REPO_URL%"=="" set "REPO_URL=%DEFAULT_REPO%"

echo %REPO_URL% | findstr /B /I "https://github.com/ git@github.com:" >nul
if %errorlevel% neq 0 (
    echo [LOI] Link khong hop le! Phai bat dau bang https://github.com/... ^(Khong dan duong dan file .zip^)
    pause
    exit /b 1
)

echo.
echo [1/4] Khoi tao Git va gom dung tep du an...
if not exist ".git" (
    git init
)
git add -A
git commit -m "Deploy QuanLyTai v5.7 Full Suite and ThongGio Client" --allow-empty
git branch -M main

echo.
echo [2/4] Ket noi kho GitHub: %REPO_URL%
git remote remove origin >nul 2>nul
git remote add origin "%REPO_URL%"

echo.
echo [3/4] Dang day ma nguon len nhanh main...
git push -u origin main --force
if %errorlevel% neq 0 (
    echo [LOI] Khong day duoc len GitHub. Kiem tra lai quyen truy cap hoac mang.
    pause
    exit /b 1
)

echo.
echo [4/4] HOAN TAT! Dang mo trang GitHub Actions de tai QuanLyTai v5.7...
set "ACTIONS_URL=%REPO_URL:.git=%/actions"
start "" "%ACTIONS_URL%"
pause
