<?php

namespace Drupal\lytics\Controller;

use Drupal\Core\Controller\ControllerBase;
use Drupal\Core\Url;
use Drupal\lytics\Entity\LyticsExperience;
use Drupal\Core\Render\Markup;


class LyticsExperienceController extends ControllerBase
{
  public function manageExperiencesListPage()
  {
    $build = [
      '#markup' => '',
    ];

    $experiences = LyticsExperience::loadMultiple();

    // Build the table
    $headers = [
      'title' => $this->t('Title'),
      'description' => $this->t('Description'),
      'status' => $this->t('Status'),
      'edit' => $this->t('Edit'),
    ];

    $rows = [];
    foreach ($experiences as $experience) {
      $status = $experience->getStatus();
      // if published color is green, if paused color is yellow, if anything else color is gray
      $statusColor = $status == 'published' ? '#00D27C' : ($status == 'paused' ? '#FCC504' : '#DBDFE4');

      $editUrl = Url::fromRoute('lytics.manage_web_experiences.edit', ['lytics_experience' => $experience->id()]);
      $rows[] = [
        'title' => $experience->getTitle(),
        'description' => $experience->getDescription(),
        'status' => [
          'data' => [
            '#markup' => Markup::create('<div style="display:inline; padding:5px 8px; background:' . $statusColor . '; border-radius: 5px; text-transform: capitalize; color:#000; font-size:14px; font-weight:600;">' . $experience->getStatus() . '</div>'),
          ],
        ],
        'edit' => [
          'data' => [
            '#type' => 'link',
            '#title' => $this->t('Edit'),
            '#url' => $editUrl,
          ],
        ],
      ];
    }



    $build['existing_experiences'] = [
      '#theme' => 'table',
      '#header' => $headers,
      '#rows' => $rows,
      '#empty' => $this->t('No experiences found.'),
    ];

    return $build;
  }
}
