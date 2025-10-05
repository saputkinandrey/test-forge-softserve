import {requestJira, view} from "@forge/bridge";
import {useEffect, useState} from "react";

/**
 *
 * @param accountID
 * @returns {string}
 */
function useGetUserName(accountID) {
    const [userName, setUserName] = useState(null);
    useEffect(() => {
        const getUserInfo = async() => {
            if(accountID) {
                const response = await requestJira(`/rest/api/2/user/search?accountId=${accountID}`, {
                    method: 'GET',
                    headers: {
                        'Accept': 'application/json',
                    }
                });
                if(response.status === 200) {
                    let data = await response.json();
                    // console.log(data);
                    // setUserInfo(data);
                    setUserName(data[0].displayName);
                } else
                {
                    console.log(response)
                }
            } else {
                console.log("accountID is null")
            }
        }
        getUserInfo();
    }, [accountID]);
    return userName;
}

export default useGetUserName;