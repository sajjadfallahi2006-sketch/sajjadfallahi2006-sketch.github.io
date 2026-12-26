# Installation guide · راهنمای نصب

## Android

1. Download the APK from the [release page](../README.md) to the phone.
2. Open it from Downloads. Check the file name and source. If the device requires permission to install from this source, review the prompt. Keep device protection enabled. Respect any administrator restrictions.
3. Select **Install**, then **Open**. If you granted a temporary installation permission, turn it off afterwards.
4. To update the original signed 9.0.1 package, install this APK over it. To remove the app, use Android Settings → Apps → Neuro Atlas 9 → Uninstall.

فایل APK را در گوشی باز کنید. منبع فایل و پیام نصب را بررسی کنید. اگر برای همین منبع مجوز نصب موقت داده‌اید، پس از پایان نصب آن را بردارید. برای ارتقا از نسخهٔ ۹.۰.۱ با امضای یکسان، نیازی به حذف برنامه نیست.

## Windows

1. Download the setup EXE. The installer does not have a publisher signature. Check its SHA-256 digest against [SHA256SUMS.txt](../SHA256SUMS.txt) before running it. If protection blocks the file, do not disable protection.
2. Select **Install & Open**. Setup writes the offline app to `%LOCALAPPDATA%\NeuroAtlas9` and creates a Start menu shortcut for the current user.
3. Open **Neuro Atlas 9** from Start. It runs in your default HTML browser. Keep the setup file for maintenance.
4. Run setup again to select **Open / Repair** or **Uninstall**. Repair restores missing files. If setup reports changed files, keep a backup and inspect them before proceeding.

پس از بررسی فایل، **Install & Open** را بزنید. برنامه با مرورگر پیش‌فرض اجرا می‌شود. نصب‌کننده را نگه دارید. برای بازسازی فایل یا میان‌بر گم‌شده **Open / Repair** و برای حذف **Uninstall** را انتخاب کنید.

## Verification and troubleshooting

From the directory containing the downloaded Windows installer, run this PowerShell command and compare the result with the checksum list.

```powershell
Get-FileHash -Algorithm SHA256 .\NeuroAtlas-9.0.2-Windows-Setup.exe
```

If the 3D view is unavailable, check WebGL support and update your browser or Android System WebView. The desktop and mobile layouts were checked in Chrome, including cached offline operation. The Windows installation, shortcut repair, file restoration and removal were tested in a temporary directory. APK signing and the embedded atlas were checked. Physical Android device testing is pending.

