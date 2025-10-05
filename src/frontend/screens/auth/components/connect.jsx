import React, { useState } from 'react';
import {Button} from '@forge/react';
import { kvs } from '@forge/kvs';
import {invoke} from "@forge/bridge";

/**
 *
 * @callback OnConnected
 * @param {boolean} ok
 */

/**
 *
 * @callback OnError
 * @param {string} errorMessage
 */

/**
 *
 * @param {OnConnected} onConnected
 * @param {OnError} onError
 * @param {string} gitHubApiKey
 * @param rest
 * @returns {Element}
 * @constructor
 */
const Connect = async ({onConnected, onError, gitHubApiKey, ...rest}) => {
    const [isConnected, setIsConnected] = useState();

    const doDisconnect = async () => {
        // do request to backend to free kvs key
        // return kvs.set('connected', false)
    }

    const doConnect = async () => {
        return Promise.resolve()
            .then(() => {
                if (isConnected) {
                    return doDisconnect();
                }
            })
            .then(() => {
                return invoke('checkApiKey', { apiKey: gitHubApiKey })
                    .then(
                        /**
                         *
                         * @param {boolean} result
                         */
                        (result) => {
                            if(result) {
                                onConnected(result)
                                setIsConnected(result)
                            }
                            // do request to backend to free kvs key

                            // return kvs.set('connected', result)
                            //     .then(() => {
                            //
                            //     })
                        }
                    )
                    .catch((err) => {
                        onError(err.message);
                    })
            });

    }


    return (
        <>
            <Button onClick={doConnect} disabled={!gitHubApiKey} />
        </>
    );
};

export default Connect;