<?php

use App\Models\CaseStudy;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;

uses(RefreshDatabase::class);

test('api can fetch case studies', function () {
    CaseStudy::factory()->count(3)->create();

    $response = $this->get(route('api.case-studies.index'));

    $response->assertOk();
    $response->assertJsonCount(3);
});


test('api serializes production case study media without empty object keys', function () {
    $this->app->detectEnvironment(fn () => 'production');

    Storage::fake('s3');

    CaseStudy::factory()->create([
        'cover_image_url' => 'case-study-media/cover.webp',
        'content_blocks' => [
            [
                'id' => 'content-image',
                'type' => 'image',
                'data' => ['url' => 'case-study-media/content.webp'],
            ],
        ],
    ]);

    $response = $this->get(route('api.case-studies.index'));

    $response->assertOk()
        ->assertJsonPath(
            '0.cover_image_url',
            Storage::disk('s3')->url('case-study-media/cover.webp')
        )
        ->assertJsonPath(
            '0.content_blocks.0.data.url',
            Storage::disk('s3')->url('case-study-media/content.webp')
        );
});
