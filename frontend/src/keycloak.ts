import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
    url: 'http://localhost:8081',
    realm: 'nexus_ai',
    clientId: 'nexus-ai'
});

export default keycloak;