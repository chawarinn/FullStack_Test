<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')
const emailError = ref('')

function validateEmail(v) {
  return /[^\s@]+@[^\s@]+\.[^\s@]+/.test(v)
}

const onSubmit = () => {
  emailError.value = ''
  if (!validateEmail(email.value)) {
    emailError.value = 'อีเมลไม่ถูกต้อง'
    return
  }
  if (!password.value) return

  localStorage.setItem('auth', 'true')
  localStorage.setItem('email', email.value)

  router.push({ name: 'dashboard' })
}

</script>
<template>
  <div class="container-fluid min-vh-100 d-flex justify-content-center align-items-center">
    <div class="row justify-content-center w-100">
      <div class="col-12 col-sm-8 col-md-6 col-lg-5">
        <div class="mb-4">
          <label class="form-label fs-5 fs-md-4">Email *</label>
          <input type="email" class="form-control fs-5 fs-md-4" v-model.trim="email" placeholder="Email" />
          <div class="text-danger small mt-1" v-if="emailError">
            {{ emailError }}
          </div>
        </div>
        <div class="mb-4">
          <label class="form-label fs-5 fs-md-4">Password *</label>
          <input type="password" class="form-control fs-5 fs-md-4" v-model.trim="password" placeholder="Password" />
        </div>

        <button class="btn btn-dark w-100 fs-5 fs-md-4" @click="onSubmit">
          Login
        </button>
      </div>
    </div>
  </div>
</template>
<style>
@media (max-width: 767px) {

  .form-control,
  .form-label,
  .btn {
    font-size: 1rem !important;
  }
}

@media (min-width: 768px) {

  .form-control,
  .form-label,
  .btn {
    font-size: 1.25rem !important;
  }
}
</style>