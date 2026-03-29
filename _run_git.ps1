Set-Location "d:\DragonCure Website"
git add -A 2>&1 | Tee-Object -FilePath "d:\DragonCure Website\_git_out.txt"
git status 2>&1 | Tee-Object -FilePath "d:\DragonCure Website\_git_out.txt" -Append
git commit -m "Initial commit: DragonCure website" 2>&1 | Tee-Object -FilePath "d:\DragonCure Website\_git_out.txt" -Append
git log -1 --oneline 2>&1 | Tee-Object -FilePath "d:\DragonCure Website\_git_out.txt" -Append
