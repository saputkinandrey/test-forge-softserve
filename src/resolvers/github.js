import Resolver from '@forge/resolver';
import { Octokit } from "@octokit/rest";

const github = new Resolver();

github.define('checkApiKey', async (req) => {
    console.log(req);
    const octokit = new Octokit({
        auth: apiKey
    })
    return octokit.request('GET /user', {
        headers: {
            'X-GitHub-Api-Version': '2022-11-28'
        }
    })
        .then((result) => {
            console.log(result);
            return true;
        })
});

github.define('getRepositoryList', async (req) => {
    const apiKey = req.payload.apiKey;
    console.log(req);

    const octokit = new Octokit({
        auth: apiKey
    })

    return octokit.request('GET /user/repos', {
        headers: {
            'X-GitHub-Api-Version': '2022-11-28'
        }
    })
        .then(result => {
            console.log(result.data);
            return result.data;
        })
});

export const gitHubHandler = github.getDefinitions();
