// Fetches repository structure from GitHub and downloads supported files

const SUPPORTED_EXTENSIONS = ['.js', '.jsx', '.ts', '.tsx', '.py', '.java', '.cpp', '.c', '.h', '.hpp'];

export async function fetchRepositoryFiles(repoUrl) {
    try {
        // Parse github.com/owner/repo
        const urlObj = new URL(repoUrl);
        const parts = urlObj.pathname.split('/').filter(Boolean);
        if (parts.length < 2) {
            throw new Error('Invalid GitHub repository URL');
        }

        const owner = parts[0];
        const repo = parts[1];

        // 1. Get default branch
        const repoInfoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
        if (!repoInfoRes.ok) {
            throw new Error(`Failed to fetch repo info: ${repoInfoRes.statusText}`);
        }
        const repoInfo = await repoInfoRes.json();
        const defaultBranch = repoInfo.default_branch;

        // 2. Fetch Git Tree recursively
        const treeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/${defaultBranch}?recursive=1`);
        if (!treeRes.ok) {
            throw new Error(`Failed to fetch repository tree: ${treeRes.statusText}`);
        }
        const treeData = await treeRes.json();

        // 3. Filter for code files
        const supportedFiles = treeData.tree.filter(item => {
            if (item.type !== 'blob') return false;
            return SUPPORTED_EXTENSIONS.some(ext => item.path.endsWith(ext));
        });

        if (supportedFiles.length === 0) {
            throw new Error('No supported code files found in the repository.');
        }

        // 4. Download files (Limit to 50 to prevent rate-limiting/timeouts in browser)
        const filesToProcess = supportedFiles.slice(0, 50);

        const downloadedFiles = await Promise.all(
            filesToProcess.map(async (file) => {
                const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${defaultBranch}/${file.path}`;
                try {
                    const res = await fetch(rawUrl);
                    const content = await res.text();

                    // Determine internal language for router
                    let language = 'javascript';
                    if (file.path.endsWith('.py')) language = 'python';
                    else if (file.path.endsWith('.java')) language = 'java';
                    else if (file.path.endsWith('.cpp') || file.path.endsWith('.c') || file.path.endsWith('.hpp') || file.path.endsWith('.h')) language = 'cpp';

                    return {
                        path: file.path,
                        content,
                        language
                    };
                } catch (e) {
                    return null;
                }
            })
        );

        return {
            success: true,
            files: downloadedFiles.filter(Boolean),
            totalFiltered: supportedFiles.length
        };

    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
}
