import React, {useEffect, useState} from 'react';
import { kvs } from '@forge/kvs';
import {invoke} from "@forge/bridge";
import RepoItem from "./repo-item";

/**
 *
 * @callback OnError
 * @param {string} errorMessage
 */

/**
 *
 * @param rest
 * @param {OnError} onError
 * @returns {Element}
 * @constructor
 */
const RepoList = async ({onError, ...rest}) => {

    const [gitHubApiKey] = useState(await kvs.get('gitHubApiKey'));
    const [isConnected] = useState(await kvs.get('connected'));

    const [repositories, setRepositories] = useState([]);

    const doGetRepositoryList = () => {
        return invoke('getRepositoryList', { apiKey: gitHubApiKey })
            .then(
                /**
                 *
                 * @param {Array} result
                 */
                (result) => {
                    console.log(result);
                    setRepositories(result);
                }
            )
            .catch((err) => {
                onError(err.message);
            })
    }

    useEffect(() => {
        if (!isConnected) {
            return;
        }
        doGetRepositoryList()
    }, [gitHubApiKey, isConnected]);

    return (
        <>
            {repositories.map(function(repository, i){
                return <RepoItem repository={repository} key={i} />;
            })}
        </>
    );
};

export default RepoList;