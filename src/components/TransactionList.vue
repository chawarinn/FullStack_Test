<script setup>
import { ref, computed } from 'vue'
import { useTxnStore } from '../store/transactions.js'

const store = useTxnStore()
const editing = ref(null)
const DeleteValue = ref(null)
const editAmount = ref('')
const editError = ref('')
const toDeleteId = ref(null)
const userEmail = ref(localStorage.getItem('email') || '')

const rows = computed(() => store.orderedTxns)

function openEdit(txn) {
  editing.value = txn
  editAmount.value = String(txn.amount)
  editError.value = ''
  const modal = new bootstrap.Modal('#editModal')
  modal.show()
}

function saveEdit() {
  const n = Number(editAmount.value)
  if (!Number.isFinite(n) || !/^\d+$/.test(String(editAmount.value)) || n < 0 || n > 100000) {
    editError.value = 'กรอกเฉพาะตัวเลข 0–100000 บาท'
    return
  }
  store.updateTxn(editing.value.id, n)
  bootstrap.Modal.getInstance('#editModal')?.hide()
}

function openDelete(txn) {
  toDeleteId.value = txn.id
  DeleteValue.value = txn
  const modal = new bootstrap.Modal('#deleteModal')
  modal.show()
}

function confirmDelete() {
  store.deleteTxn(toDeleteId.value)
  bootstrap.Modal.getInstance('#deleteModal')?.hide()
}

const perPage = ref(10)
const currentPage = ref(1)

const total = computed(() => store.orderedTxns.length)

const paginatedRows = computed(() => {
  const start = (currentPage.value - 1) * perPage.value
  const end = start + perPage.value
  return store.orderedTxns.slice(start, end)
})

const from = computed(() => total.value === 0 ? 0 : (currentPage.value - 1) * perPage.value + 1)
const to = computed(() => {
  const end = currentPage.value * perPage.value
  return end > total.value ? total.value : end
})
</script>

<template>
  <div>
    <div class="table-responsive">
      <table class="table table-bordered table-sm text-center align-middle border-dark w-100 mx-auto fs-4">
        <thead>
          <tr>
            <td>Datetime</td>
            <td>Amount</td>
            <td>Status</td>
            <td class="d-none d-md-table-cell">Email</td>
            <td>Action</td>
          </tr>
        </thead>
        <tbody>
          <tr v-if="rows.length === 0">
            <td colspan="5" class="text-muted">ยังไม่มีรายการ</td>
          </tr>
          <tr v-for="t in rows" :key="t.id">
            <td>
              {{ new Date(t.createdAt).toLocaleString('th-TH', {
                timeZone: 'Asia/Bangkok',
                hour12: false,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              }) }}
            </td>
            <td>{{ t.amount.toLocaleString() }}</td>
            <td :class="t.type === 'deposit' ? 'text-success' : 'text-danger'">
              {{ t.type === 'deposit' ? 'ฝาก' : 'ถอน' }}
            </td>
            <td class="d-none d-md-table-cell">{{ userEmail }}</td>
            <td>
              <div class="btn-group btn-group-sm" style="min-width: 75px;">
                <button v-if="t.type === 'deposit'" class="btn btn-secondary btn-dark fs-5 w-100" @click="openEdit(t)">
                  Edit
                </button>
                <button v-else class="btn btn-secondary btn-dark fs-5 w-100" @click="openDelete(t)">
                  Delete
                </button>
              </div>
            </td>

          </tr>
        </tbody>
      </table>
    </div>

    <div class="modal fade" id="editModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0">
            <h5 class="modal-title">แก้ไขจำนวนเงินฝาก</h5>
          </div>
          <div class="modal-body">
            <div>ของวันที่
              {{ editing ? new Date(editing.createdAt).toLocaleString('th-TH', {
                timeZone: 'Asia/Bangkok',
                hour12: false,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              }) : '' }} </div>
            <div>จากอีเมล {{ userEmail }}</div>
            <label class="form-label mt-3">จำนวนเงิน *</label>
            <input class="form-control" v-model="editAmount" inputmode="numeric" pattern="[0-9]*" />
            <div class="text-danger small mt-1" v-if="editError">{{ editError }}</div>
          </div>

          <div class="modal-footer justify-content-start border-0">
            <button type="button" class="btn btn-secondary me-2 btn-dark" @click="saveEdit">
              ยืนยัน
            </button>
            <button type="button" class="btn text-dark" data-bs-dismiss="modal">
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal fade" id="deleteModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content w-75 mx-auto">
          <div class="modal-header border-0">
            <h5 class="modal-title">ยืนยันการลบ</h5>
          </div>
          <div class="modal-body">
            <div v-if="DeleteValue">จำนวนเงินถอน {{ DeleteValue.amount.toLocaleString() }} บาท</div>
            <div>ของวันที่
              {{ DeleteValue ? new Date(DeleteValue.createdAt).toLocaleString('th-TH', {
                timeZone: 'Asia/Bangkok',
                hour12: false,
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              }) : '' }} </div>
            <div>จากอีเมล {{ userEmail }}</div>
          </div>
          <div class="modal-footer justify-content-start border-0">
            <button type="button" class="btn btn-secondary btn-dark me-2" @click="confirmDelete">
              ยืนยัน
            </button>
            <button type="button" class="btn text-dark" data-bs-dismiss="modal">
              ยกเลิก
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="mt-2 fs-5">
      แสดง {{ from }} ถึง {{ to }} จาก {{ total }} รายการ
    </div>
  </div>
</template>
<style scoped>
.table td,
.table th {
  white-space: normal !important;
  word-wrap: break-word;
  word-break: break-word;
  max-width: 200px;
}

thead td {
  white-space: nowrap !important;
  overflow: hidden;
  text-overflow: ellipsis;
}

.modal-body {
  word-wrap: break-word;
  word-break: break-word;
  white-space: normal;
}

@media (max-width: 767.98px) {
  .fs-4 {
    font-size: 1rem !important;
  }

  .fs-5 {
    font-size: 0.875rem !important;
  }

  .btn {
    padding: 0.25rem 0.5rem;
    font-size: 0.8rem;
  }

  .btn-group-sm .btn {
    font-size: 0.75rem;
    position: relative;
  }

  .modal-content {
    font-size: 0.9rem;
  }
}
</style>