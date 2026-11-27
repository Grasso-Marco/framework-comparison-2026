<?php

// CORS: exactly http://localhost:3001 to http://localhost:3004 may call the API
return [
    'paths' => ['api/*'],
    'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    'allowed_origins' => array_map(fn (int $port) => "http://localhost:$port", range(3001, 3004)),
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['Content-Type'],
    'exposed_headers' => [],
    'max_age' => 86400,
    'supports_credentials' => false,
];