@echo off
setlocal enabledelayedexpansion

REM Define remote names and URLs
set GITHUB_NAME=github
set GITHUB_URL=https://github.com/Grasso-Marco/framework-comparison-2026.git
set GITLAB_NAME=gitlab
set GITLAB_URL=https://gitlab.com/MarcoGrasso/framework-comparison-2026.git
set BITBUCKET_NAME=bitbucket
set BITBUCKET_URL=https://grasso-marco-admin@bitbucket.org/grasso-marco/framework-comparison-2026.git

REM Show current remotes
echo Current git remotes:
git remote -v

REM Check and add remotes if missing
for %%R in (GITHUB GITLAB BITBUCKET) do (
    set REMOTE_NAME=!%%R_NAME!
    set REMOTE_URL=!%%R_URL!
    git remote get-url !REMOTE_NAME! >nul 2>&1
    if errorlevel 1 (
        echo Adding missing remote: !REMOTE_NAME!
        git remote add !REMOTE_NAME! !REMOTE_URL!
    ) else (
        REM Check if the URL matches
        for /f "tokens=*" %%u in ('git remote get-url !REMOTE_NAME!') do (
            if /i not "%%u"=="!REMOTE_URL!" (
                echo WARNING: Remote !REMOTE_NAME! exists but URL does not match.
                echo   Current: %%u
                echo   Expected: !REMOTE_URL!
            )
        )
    )
)

REM Stage all changes
git add -A

REM Prompt for commit message
set /p commitmsg=Enter commit message: 

REM Commit
git commit -m "%commitmsg%"

REM Push to all remotes
for %%R in (GITHUB GITLAB BITBUCKET) do (
    set REMOTE_NAME=!%%R_NAME!
    echo Pushing to !REMOTE_NAME!...
    git push !REMOTE_NAME! main
)

echo Done!
pause
