@echo off
rem clean old cache
echo -=-=-=-=-=-=-=-
echo cleanning cache
call npx hexo clean

rem generate blog root
echo -=-=-=-=-=-=-=-
echo generating page
call npx hexo generate

rem deploy
echo -=-=-=-=-=-=-=-
echo deploying pages
call npx hexo deploy

rem clean old cache
echo -=-=-=-=-=-=-=-
echo cleanning cache
call npx hexo clean