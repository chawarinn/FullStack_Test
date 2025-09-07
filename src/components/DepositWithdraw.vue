<script setup>
import { ref } from 'vue'
import { useTxnStore } from '../store/transactions.js'


const store = useTxnStore()
const amount = ref('')
const error = ref('')
const transactionType = ref('')

function parseAmount() {
  const raw = String(amount.value).replace(/[^\d]/g, '')
  if (!raw) return null
  const n = Number(raw)
  if (!Number.isFinite(n) || n < 0 || n > 100000) return null
  return n
}

function openModal(type) {
  error.value = ''
  const n = parseAmount()
  if (n === null) {
    error.value = 'กรอกเฉพาะตัวเลข 0–100000 บาท'
    return
  }
  if (type === 'withdraw' && n > store.balance) {
    error.value = 'ยอดเงินไม่เพียงพอ'
    return
  }
  transactionType.value = type
  const modal = new bootstrap.Modal(document.getElementById('confirmModal'))
  modal.show()
}

function confirmTransaction() {
  const n = parseAmount()
  console.log('Parsed amount:', n)
  console.log('Transaction type:', transactionType.value)
  if (n === null) {
    alert('จำนวนเงินไม่ถูกต้อง')
    return
  }
  if (transactionType.value === 'deposit') store.deposit(n)
  else store.withdraw(n)
  amount.value = ''
  const modalEl = document.getElementById('confirmModal')
  let modal = bootstrap.Modal.getInstance(modalEl)
  if (!modal) modal = new bootstrap.Modal(modalEl)
  modal.hide()
}

</script>
<template>
  <div class="container">
    <div class="row justify-content-center">
      <div class="col-12 col-sm-10 col-md-6 col-lg-4 mt-5">
        <label class="form-label fs-4">จำนวนเงิน *</label>
        <input type="number" class="form-control fs-5" v-model="amount" placeholder="กรอกจำนวนเงิน" />
        <div class="text-danger small mt-1 mb-4" v-if="error">{{ error }}</div>
        <div class="d-flex flex-row gap-3 mt-4">
          <button class="btn btn-success flex-fill btn-lg-custom" @click="openModal('deposit')">
            ฝาก
          </button>
          <button class="btn btn-danger flex-fill btn-lg-custom" @click="openModal('withdraw')">
            ถอน
          </button>
        </div>
      </div>
    </div>
  </div>
  <div class="modal fade" id="confirmModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header border-0">
          <h5 class="modal-title">ยืนยันการฝาก-ถอน</h5>
        </div>
        <div class="modal-body fs-5">
          จำนวนเงิน {{ amount }} บาท
        </div>
        <div class="modal-footer justify-content-start border-0">
          <button type="button" class="btn btn-secondary btn-dark me-2" @click="confirmTransaction">
            ยืนยัน
          </button>
          <button type="button" class="btn text-dark" data-bs-dismiss="modal">
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<style>
@media (min-width: 992px) {

  .form-label,
  .form-control,
  .btn {
    font-size: 1.25rem;
  }
}
</style>
