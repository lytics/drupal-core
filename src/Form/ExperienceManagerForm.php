<?php

namespace Drupal\lytics\Form;

use Drupal\Core\Form\FormBase;
use Drupal\Core\Form\FormStateInterface;
use Drupal\Core\Messenger\MessengerInterface;
use Drupal\lytics\Entity\LyticsExperience;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Drupal\Component\Serialization\Json;
use Drupal\Core\Render\Markup;
use Drupal\Core\Cache\Cache;


class ExperienceManagerForm extends FormBase
{

  /**
   * The messenger service.
   *
   * @var \Drupal\Core\Messenger\MessengerInterface
   */
  protected $messenger;

  /**
   * Constructs a new ExperienceManagerForm object.
   *
   * @param \Drupal\Core\Messenger\MessengerInterface $messenger
   *   The messenger service.
   */
  public function __construct(MessengerInterface $messenger)
  {
    $this->messenger = $messenger;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container)
  {
    return new static(
      $container->get('messenger')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function getFormId()
  {
    return 'experience_manager_form';
  }

  /**
   * Form submission handler for the delete button.
   */
  public function deleteExperience(array &$form, FormStateInterface $form_state)
  {
    $values = $form_state->getValues();
    $id = $values['id'];

    // Load the LyticsExperience entity.
    $experience = LyticsExperience::load($id);

    if ($experience) {
      // Delete the entity.
      $experience->delete();
      // Show a success message.
      $this->messenger->addMessage($this->t('Experience deleted successfully.'));
    } else {
      // Show an error message if the entity doesn't exist.
      $this->messenger->addError($this->t('Unable to delete the experience. It may not exist.'));
    }

    // Redirect to a desired page.
    $form_state->setRedirect('lytics.manage_web_experiences');
  }

  /**
   * {@inheritdoc}
   */
  public function buildForm(array $form, FormStateInterface $form_state, LyticsExperience $lytics_experience = NULL)
  {
    $config = \Drupal::config('lytics.settings');
    $accountID = $config->get('account_id');
    $apitoken = $config->get('apitoken');
    $config = $lytics_experience ? $lytics_experience->getConfiguration() : '';

    $form['id'] = [
      '#type' => 'hidden',
      '#value' => $lytics_experience ? $lytics_experience->id() : NULL,
    ];

    $form['title'] = [
      '#type' => 'hidden',
      '#title' => $this->t('Title'),
      '#required' => TRUE,
      '#default_value' => $lytics_experience ? $lytics_experience->getTitle() : '',
      '#attributes' => [
        'id' => 'edit-title',
      ],
    ];

    $form['description'] = [
      '#type' => 'hidden',
      '#title' => $this->t('Description'),
      '#rows' => 2,
      '#required' => FALSE,
      '#default_value' => $lytics_experience ? $lytics_experience->getDescription() : '',
      '#attributes' => [
        'id' => 'edit-description',
      ],
    ];

    $form['status'] = [
      '#type' => 'hidden',
      '#title' => $this->t('Status'),
      '#options' => [
        'draft' => $this->t('Draft'),
        'review' => $this->t('Review'),
        'published' => $this->t('Published'),
        'paused' => $this->t('Paused'),
      ],
      '#attributes' => [
        'id' => 'edit-status',
      ],
      '#default_value' => $lytics_experience ? $lytics_experience->getStatus() : 'draft',
    ];

    $form['config'] = [
      '#type' => 'hidden',
      '#title' => $this->t('Configuration'),
      '#required' => FALSE,
      '#rows' => 10,
      '#element_validate' => [
        [$this, 'validateJson'],
      ],
      '#default_value' => $lytics_experience ? $lytics_experience->getConfiguration() : '',
      '#attributes' => [
        'id' => 'edit-configuration',
      ],
    ];

    $form['experience_wizard'] = [
      '#markup' => Markup::create('<lytics-experiencewiz accountid="' . $accountID . '" accesstoken="' . $apitoken . '" pathforaconfig="' . base64_encode($config) . '"></lytics-experiencewiz>'),
      '#attached' => [
        'library' => [
          'lytics/lytics-web-component',
        ],
      ],
    ];

    $form['submit'] = [
      '#type' => 'submit',
      '#value' => $this->t('Save'),
      '#attributes' => [
        'style' => 'background: linear-gradient(88.28deg, #29183E 39.14%, #0E5BA3 99.68%); color: white; border: none; padding: 15px 50px; border-radius: 5px; float: right;',
      ],
    ];

    $form['actions']['delete'] = [
      '#type' => 'submit',
      '#value' => $this->t('Delete'),
      '#submit' => ['::deleteExperience'],
      '#attributes' => [
        'style' => 'background-color: red; color: white; border: none; padding: 15px 20px; border-radius: 5px; float: left;',
      ],
    ];


    return $form;
  }

  // Add a custom validation callback to ensure the input is valid JSON.
  public function validateJson($element, FormStateInterface $form_state)
  {
    $value = $form_state->getValue('configuration');
    if (!empty($value)) {
      $decoded = json_decode($value);
      if ($decoded === null) {
        $form_state->setError($element, $this->t('The configuration must be valid JSON.'));
      }
    }
  }

  /**
   * {@inheritdoc}
   */
  public function submitForm(array &$form, FormStateInterface $form_state)
  {
    // Save form submission as a Lytics Experience entity.
    $values = $form_state->getValues();

    // If an entity ID is present, load the entity for editing; otherwise, create a new one.
    $entity = !empty($values['id']) ? LyticsExperience::load($values['id']) : LyticsExperience::create();
    $entity->setTitle($values['title']);
    $entity->setDescription($values['description']);
    $entity->setConfiguration($values['config']);
    $entity->setStatus($values['status']);
    $entity->save();

    // Display a success message.
    $this->messenger->addMessage($this->t('Lytics Experience saved successfully.'));

    // Clear cache for the LyticsExperience entity type.
    $entity_type_id = $entity->getEntityTypeId();
    Cache::invalidateTags(["entity_type:$entity_type_id"]);

    // Clear the page cache.
    \Drupal::service('page_cache_kill_switch')->trigger();

    $form_state->setRedirect('lytics.manage_web_experiences');
  }
}
