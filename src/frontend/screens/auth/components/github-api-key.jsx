import React, {useEffect, useState} from 'react';
import {Label, RequiredAsterisk, Textfield} from '@forge/react';
import useDebounce from "../hooks/useDebounse";

/**
 *
 * @callback OnChangeGitHubApi
 * @param {string} apiKey
 */
/**
 *
 * @param {OnChangeGitHubApi} onChange
 * @param rest
 * @returns {Element}
 * @constructor
 */
const GitHubApiKey = ({onChange, ...rest}) => {
    const [gitHubApiKey, setGitHubApiKey] = useState(); // await kvs.get('gitHubApiKey')
    useDebounce(gitHubApiKey, 500, (debounced) => {
        onChange(debounced)
    }); // 500ms debounce delay

    return (
        <>
            <Label labelFor="gitHubApiKey">
                Enter your GitHub API key
                <RequiredAsterisk />
            </Label>
            <Textfield
                name="gitHubApiKey"
                id="gitHubApiKey"
                placeholder="GitHub API Key"
                onChange={e => setGitHubApiKey(e.target.value)}
            />
        </>
    );
};

export default GitHubApiKey;