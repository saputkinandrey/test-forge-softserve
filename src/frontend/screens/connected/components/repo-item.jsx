import React, { useState } from 'react';
import {Button} from '@forge/react';
import { kvs } from '@forge/kvs';
import {invoke} from "@forge/bridge";
/**
 *
 * @param rest
 * @param {Object} repository
 * @returns {Element}
 * @constructor
 */
const RepoItem = async ({repository, ...rest}) => {

    const [gitHubApiKey] = useState(await kvs.get('gitHubApiKey'));
    const [isConnected] = useState(await kvs.get('connected'));

    return (
        <>

        </>
    );
};

export default RepoItem;