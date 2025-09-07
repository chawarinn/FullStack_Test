<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import DepositWithdraw from '../components/DepositWithdraw.vue'
import TransactionList from '../components/TransactionList.vue'
import { useTxnStore } from '../store/transactions.js'

const router = useRouter()
const store = useTxnStore()

const active = ref('dw')
const menuOpen = ref(false)
const balanceFmt = computed(() => store.balance.toLocaleString())

function logout() {
  localStorage.removeItem('auth')
  router.push({ name: 'login' })
}
</script>
<template>
  <div class="d-flex justify-content-between align-items-center border-bottom border-2 border-dark px-4 py-3">
    <div class="d-flex align-items-center">
      <button class="btn btn-outline-secondary m-2 border-0 menu-toggle" @click="menuOpen = !menuOpen">
        <i class="bi bi-list fs-1"></i>
      </button>
      <h5 class="mb-0 fs-3">Clicknext</h5>
    </div>
    <button class="btn btn-secondary btn-dark" style="width: 120px;" @click="logout">Logout</button>
  </div>

  <div class="d-flex">
    <div class="sidebar" :class="{ show: menuOpen }">
      <div class="list-group">
        <button class="btn btn-secondary list-group-item list-group-item-action fs-4 text-center mb-3"
          :class="{ active: active === 'dw' }" @click="active = 'dw'; menuOpen = false">
          Deposit / Withdraw
        </button>
        <button class="btn btn-secondary list-group-item list-group-item-action fs-4 text-center"
          :class="{ active: active === 'txn' }" @click="active = 'txn'; menuOpen = false">
          Transaction
        </button>
      </div>
      <button type="button" class="btn close-btn d-block d-md-none fs-4" @click="menuOpen = false">
        Close
      </button>
    </div>
    <div class="flex-grow-1 p-4" style="margin-top: 50px;">
      <div class="form-label fs-4 " :class="active === 'dw' ? 'text-center' : 'text-start'">
        <template v-if="active === 'dw'">
          จำนวนเงินคงเหลือ {{ balanceFmt }} บาท
        </template>
        <template v-else>
          ประวัติรายการฝากถอน
        </template>
      </div>
      <DepositWithdraw v-if="active === 'dw'" />
      <TransactionList v-else />
    </div>
  </div>
</template>

<style scoped>
html,
body {
  overflow-x: hidden;
}

.sidebar {
  background-color: #f0f0f0;
  min-height: 100vh;
  width: 240px;
  padding: 20px;
  border-right: 1px solid #ddd;
  transition: transform 0.3s ease-in-out;

  display: flex;
  flex-direction: column;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    top: 0;
    left: 0;
    transform: translateX(-100%);
    z-index: 1050;
  }

  .sidebar.show {
    transform: translateX(0);
  }
}

.close-btn {
  margin-top: auto;
  background: none;
  border: none;
  color: #333;
  font-size: 1.2rem;
  padding: 10px;
  text-align: center;
}

.close-btn:hover {
  background-color: #e0e0e0;
  color: #000;
  cursor: pointer;
}

.menu-toggle {
  display: none;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: inline-block;
  }
}

.list-group {
  display: flex;
  flex-direction: column;
  background-color: #f0f0f0;
}

.list-group-item {
  border-radius: 10px;
  margin: 1px 0;
  border: none !important;
  background-color: #f0f0f0;
}

.list-group-item+.list-group-item {
  border-top: none;
  background-color: #f0f0f0;
}

.list-group-item.active {
  background-color: #343a40;
  color: #ffffff;
  border-color: #343a40;
}

.btn-dark {
  background-color: #343a40;
  border-color: #343a40;
}

.btn-dark:hover {
  background-color: #23272b;
  border-color: #1d2124;
}

.btn-success {
  background-color: #28a745;
  border-color: #28a745;
  color: #ffffff;
}

.btn-success:hover {
  background-color: #218838;
  border-color: #1e7e34;
}

.btn-danger {
  background-color: #dc3545;
  border-color: #dc3545;
  color: #ffffff;
}

.btn-danger:hover {
  background-color: #c82333;
  border-color: #bd2130;
}
</style>
