import React, { useEffect, useState } from 'react';
import { Heading, Lozenge, Text } from '@forge/react';
import { invoke, view, requestJira } from '@forge/bridge';
import GitHubApiKey from "./components/github-api-key";
import useGetContext from "./hooks/useGetContext";
import useGetUserName from "./hooks/useGetUserName";
import Connect from "./components/connect";

/**
 *
 * @callback SelectTab
 * @param {number} tabId
 */

/**
 *
 * @param {SelectTab} selectTab
 * @param rest
 * @returns {Element}
 * @constructor
 */
const Auth = ({selectTab, ...rest}) => {
    const [gitHubApiKey, setGitHubApiKey] = useState(null);

    const context = useGetContext();
    console.log('CONTEXT', context);

    return (
        <>
            <GitHubApiKey
                onChange={(apiKey) => setGitHubApiKey(apiKey)}
            />
            {/*<Connect*/}
            {/*    gitHubApiKey={gitHubApiKey}*/}
            {/*    onConnected={(ok) => {*/}
            {/*        // redirect to screen "Connected"*/}
            {/*        selectTab(1)*/}
            {/*    }}*/}
            {/*    onError={(message) => {*/}
            {/*        console.error(message);*/}
            {/*    }}*/}
            {/*/>*/}
        </>
    );
};

export default Auth;