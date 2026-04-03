@echo off
echo ================================================
echo   DEPLOIEMENT 37MEGAPIXELS SUR GITHUB
echo ================================================
echo.

set /p username="Entrez votre nom d'utilisateur GitHub: "

echo.
echo Verification du depot Git...
git status

echo.
echo Ajout du remote GitHub...
git remote add origin https://github.com/%username%/37megapixel.git

if errorlevel 1 (
    echo.
    echo [INFO] Le remote existe deja, mise a jour...
    git remote set-url origin https://github.com/%username%/37megapixel.git
)

echo.
echo Push vers GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo [ERREUR] Le push a echoue. Essai avec force push...
    git pull origin main --allow-unrelated-histories
    git push -u origin main
)

echo.
echo ================================================
echo   DEPLOIEMENT TERMINE !
echo ================================================
echo.
echo Votre depot GitHub: https://github.com/%username%/37megapixel
echo.
echo Prochaine etape: Deployer sur Vercel
echo 1. Allez sur https://vercel.com/new
echo 2. Importez votre depot 37megapixel
echo 3. Cliquez sur Deploy
echo.
pause
