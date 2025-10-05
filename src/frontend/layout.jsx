import React, { useEffect, useState } from 'react';
import { Tabs, TabList, TabPanel, Tab, Box } from "@forge/react";
import Auth from "./screens/auth/auth";

const Layout = () => {
    const [selected, setSelected] = useState(0);

    return (
        <Tabs onChange={setSelected} selected={selected} id="screens">
            <TabList>
                <Tab>Auth</Tab>
                <Tab>Connected</Tab>
            </TabList>
            <TabPanel>
                <Box padding="space.300">
                    <Auth selectTab={setSelected} />
                </Box>
            </TabPanel>
            <TabPanel>
                <Box padding="space.300">
                    <Auth selectTab={setSelected}  />
                </Box>
            </TabPanel>
        </Tabs>
    );
};

export default Layout
