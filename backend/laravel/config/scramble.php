<?php

// OpenAPI generator. Everything else uses the package defaults.
return [
    // The default is ['web', RestrictedDocsAccess]: 'web' needs sessions and an APP_KEY, and the
    // access gate only allows the "local" environment. The docs of this project are public.
    'middleware' => [],
    // Paths in the document include /api, like in the other backends
    'api_path' => '',
    'info' => ['version' => '1.0.0'],
];