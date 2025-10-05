import React, { useEffect, useState } from 'react';
import { Heading, Lozenge, Text } from '@forge/react';
import { invoke, view, requestJira } from '@forge/bridge';
import GitHubApiKey from "./components/github-api-key";
import useGetContext from "./hooks/useGetContext";
import useGetUserName from "./hooks/useGetUserName";
import Connect from "./components/connect";


const Connected = () => {
    const [gitHubApiKey, setGitHubApiKey] = useState(null);

    const context = useGetContext();
    const userName = useGetUserName(context.accountId);

    useEffect(() => {
        invoke('getText', { example: 'my-invoke-variable' }).then(setData);
    }, []);

    return (
        <>
            <GitHubApiKey
                onChange={(apiKey) => setGitHubApiKey(apiKey)}
            />
            <Connect
                gitHubApiKey={gitHubApiKey}
                onConnected={(ok) => {
                    // redirect to screen "Connected"
                }}
                onError={(message) => {
                    console.error(message);
                }}
            ></Connect>
        </>
    );
};

export default Connected;