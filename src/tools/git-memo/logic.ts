export const GIT_MEMO = `# Git commands cheat sheet

## Inspect history

\`\`\`bash
git status -sb
git log --oneline --graph --decorate --all
git diff
git diff --staged
git show <commit>
git blame <file>
\`\`\`

## Branch and switch

\`\`\`bash
git switch <branch>
git switch -c <new-branch>
git branch -a
git branch -m <new-name>
git branch -d <branch>
\`\`\`

## Synchronize changes

\`\`\`bash
git fetch --all --prune
git pull --rebase
git push -u origin <branch>
git remote -v
\`\`\`

## Commit and amend

\`\`\`bash
git add -p
git commit -m "message"
git commit --amend --no-edit
git restore --staged <file>
git restore <file>
\`\`\`

## Rewrite safely

\`\`\`bash
git rebase -i HEAD~3
git cherry-pick <commit>
git revert <commit>
git reflog
\`\`\`

| Need | Command range |
| --- | --- |
| Discard unstaged change | \`git restore <file>\` |
| Unstage a file | \`git restore --staged <file>\` |
| Find lost commit | \`git reflog\` |
| Edit recent commits | \`git rebase -i HEAD~N\` |
`;
