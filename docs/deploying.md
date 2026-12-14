# Deploying and rolling back

For maintainers. GitHub Pages publishes the `stable` branch, so deploying means moving `stable` forward to `main` (see [Branches](../CONTRIBUTING.md#branches)). Only deploy a commit whose [checks](../CONTRIBUTING.md#checks) passed.

## Deploying

From an up-to-date `main`:

```bash
git switch main
git pull
git push origin main:stable
```

The push only succeeds if `stable` can move forward to `main` without losing commits.

GitHub replies with `Bypassed rule violations for refs/heads/stable` and `Cannot update this protected ref`. This is expected: you're an admin or maintainer, so the push-restriction ruleset lets you through and logs it. The push worked if the last line shows `main -> stable`.

- GitHub Pages rebuilds in under a minute. Check the build in the **Actions** tab, or with `gh run list -R MDLutoronto/libguide-toolkit -L 1`.
- Browsers and GitHub's CDN can keep the old files for up to 10 minutes. Hard-refresh the guide (Ctrl+Shift+R) to see your change sooner.
- Optionally, tag the release so you can find it later: `git tag v1.1.0 && git push origin v1.1.0`.

## Rolling back

Revert the bad commit on `main`, then deploy again:

```bash
git switch main
git pull
git revert COMMIT-ID
git push origin main
git push origin main:stable
```

Force-pushing `stable` back to an older commit is blocked, so always roll back with a revert.
