<script setup lang="ts">
import { reactive, ref } from 'vue'
import type { ApiError, Task, TaskInput } from '../api/tasks'
import { priorityOptions, statusOptions } from '../lib/labels'
import { validateTask, type FieldErrors, type TaskFormValues } from '../lib/validation'

const props = defineProps<{
  task?: Task // set when editing
  submitLabel: string
  cancelTo: string
  save: (input: TaskInput) => Promise<void> // a function prop, so the form can await the result
}>()

const orNull = (value: string) => (value.trim() === '' ? null : value)

// One form for creating and editing. Forms: v-model binds the inputs to the reactive values,
// validation runs on submit, field errors come from the client rules or from a 422 response.
const values = reactive<TaskFormValues>({
  title: props.task?.title ?? '',
  descriptionShort: props.task?.descriptionShort ?? '',
  descriptionLong: props.task?.descriptionLong ?? '',
  status: props.task?.status ?? 'new',
  priority: props.task?.priority ?? 'medium',
  dueDate: props.task?.dueDate ?? '',
})
const errors = ref<FieldErrors>({})
const formError = ref<string | null>(null)
const submitting = ref(false)

function clearError(field: keyof TaskFormValues) {
  delete errors.value[field]
}

async function handleSubmit() {
  formError.value = null

  const found = validateTask(values)
  errors.value = found
  if (Object.keys(found).length > 0) return

  submitting.value = true
  try {
    await props.save({
      title: values.title.trim(),
      descriptionShort: orNull(values.descriptionShort),
      descriptionLong: orNull(values.descriptionLong),
      status: values.status,
      priority: values.priority,
      dueDate: values.dueDate || null,
    })
  } catch (error) {
    const apiError = error as ApiError
    const known = apiError.errors?.filter((e) => e.field in values) ?? []
    if (known.length > 0) {
      errors.value = Object.fromEntries(known.map((e) => [e.field, e.message]))
    } else {
      formError.value = apiError.message
    }
    submitting.value = false
  }
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="handleSubmit">
    <div v-if="formError" class="alert" role="alert">{{ formError }}</div>

    <div class="field">
      <label class="field__label" for="title">Title *</label>
      <input id="title" v-model="values.title" class="input" :aria-invalid="!!errors.title" @input="clearError('title')" />
      <p v-if="errors.title" class="field__error">{{ errors.title }}</p>
    </div>

    <div class="field">
      <label class="field__label" for="descriptionShort">Short description</label>
      <input
        id="descriptionShort"
        v-model="values.descriptionShort"
        class="input"
        :aria-invalid="!!errors.descriptionShort"
        @input="clearError('descriptionShort')"
      />
      <p v-if="errors.descriptionShort" class="field__error">{{ errors.descriptionShort }}</p>
    </div>

    <div class="field">
      <label class="field__label" for="descriptionLong">Long description</label>
      <textarea
        id="descriptionLong"
        v-model="values.descriptionLong"
        class="input"
        rows="6"
        :aria-invalid="!!errors.descriptionLong"
        @input="clearError('descriptionLong')"
      />
      <p v-if="errors.descriptionLong" class="field__error">{{ errors.descriptionLong }}</p>
    </div>

    <div class="field-row">
      <div class="field">
        <label class="field__label" for="status">Status</label>
        <select id="status" v-model="values.status" class="input" @change="clearError('status')">
          <option v-for="option in statusOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
        <p v-if="errors.status" class="field__error">{{ errors.status }}</p>
      </div>

      <div class="field">
        <label class="field__label" for="priority">Priority</label>
        <select id="priority" v-model="values.priority" class="input" @change="clearError('priority')">
          <option v-for="option in priorityOptions" :key="option.value" :value="option.value">{{ option.label }}</option>
        </select>
        <p v-if="errors.priority" class="field__error">{{ errors.priority }}</p>
      </div>

      <div class="field">
        <label class="field__label" for="dueDate">Due date</label>
        <input
          id="dueDate"
          v-model="values.dueDate"
          type="date"
          class="input"
          :aria-invalid="!!errors.dueDate"
          @input="clearError('dueDate')"
        />
        <p v-if="errors.dueDate" class="field__error">{{ errors.dueDate }}</p>
      </div>
    </div>

    <div class="form__actions">
      <button type="submit" class="btn btn--primary" :disabled="submitting">
        {{ submitting ? 'Saving…' : submitLabel }}
      </button>
      <RouterLink :to="cancelTo" class="btn">Cancel</RouterLink>
    </div>
  </form>
</template>
