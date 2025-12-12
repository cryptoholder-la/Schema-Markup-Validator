export const VALIDATION_RULES = {
    'Article': {
        required: ['headline', 'author', 'datePublished'],
        recommended: ['image', 'dateModified', 'publisher', 'mainEntityOfPage']
    },
    'Product': {
        required: ['name'],
        recommended: ['image', 'brand', 'offers', 'description', 'sku', 'aggregateRating']
    },
    'Event': {
        required: ['name', 'startDate', 'location'],
        recommended: ['endDate', 'description', 'image', 'organizer', 'offers']
    },
    'Organization': {
        required: ['name'],
        recommended: ['url', 'logo', 'contactPoint', 'sameAs']
    },
    'Person': {
        required: ['name'],
        recommended: ['url', 'image', 'jobTitle', 'affiliation']
    },
    'Recipe': {
        required: ['name', 'author', 'description'],
        recommended: ['image', 'prepTime', 'cookTime', 'totalTime', 'recipeYield', 'nutrition']
    },
    'JobPosting': {
        required: ['title', 'description', 'datePosted', 'hiringOrganization', 'jobLocation'],
        recommended: ['validThrough', 'employmentType', 'baseSalary']
    },
    'A2AProtocol': {
        required: ['name', 'protocolVersion'],
        recommended: ['supportedNetworks', 'currency', 'clearingMechanism']
    },
    'MPCProtocol': {
        required: ['name', 'threshold'],
        recommended: ['nodeCount', 'securityLevel', 'encryptionType']
    }
};