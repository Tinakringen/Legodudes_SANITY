import {createClient} from '@sanity/client'

const client = createClient({
    projectId: "2p3hxfvn",
    dataset: "production",
    useCdn: true,
    apiVersion: "2026-04-13"
    
})

export default client