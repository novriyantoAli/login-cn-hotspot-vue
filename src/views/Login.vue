<template>
<div class="flex min-h-screen items-center justify-center">
  <form @submit.prevent="handleLogin">
  <div class="w-full max-w-sm mx-auto bg-white p-6 rounded-xl border border-gray-200">
    <h1 class="text-2xl font-bold mb-4 text-center">Login</h1>
    <p class="text-xs text-gray-600 mb-8 text-center">
      Masuk untuk mulai menggunakan layanan kami
    </p>
    <!-- username section  -->
    <div class="mb-4" v-if="login.$state.mode !== 's'">
      <label htmlFor="username" class="text-xs font-medium text-gray-700 mb-1 block">
        {{ login.$state.mode === "v" ? "Voucher" : "Username"}}
      </label>
      <div class="relative">
        <span class="absolute inset-y-0 left-3 flex items-center text-gray-400">
          <UserIcon class="w-4 h-4" />
        </span>
        <input
        id="username"
        type="text"
        :placeholder="login.$state.mode === 'v' ? 'Voucher' : 'Username'"
        v-model="login.$state.username"
        @input="login.setUsername(login.$state.username)"
        class="w-full border border-gray-200 p-2 pl-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-900"
        />
      </div>
    </div>

    <!-- password section -->
    <div class="mb-4" v-if="login.$state.mode !== 'v' && login.$state.mode !== 's'">
      <label htmlFor="password" class="text-xs font-medium text-gray-700 mb-1 block">
        Password
      </label>
      <div class="relative">
        <span class="absolute inset-y-0 left-3 flex items-center text-gray-400">
          <LockClosedIcon class="w-4 h-4" />
        </span>
        <input
         id="password"
         type="password"
         placeholder="Password"
         v-model="login.$state.password"
         @input="login.setPassword(login.$state.password)"
         class="w-full border border-gray-200 p-2 pl-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-900"
        />
      </div>
    </div>

    <!-- button login section -->
    <div class="mb-4 flex justify-center gap-6">
      <label class="flex items-center gap-2 cursor-pointer">
        <input
         type="radio"
         name="role"
         value="up"
         v-model="login.$state.mode"
         @change="login.setMode(login.$state.mode)"
         class="text-red-900 focus:ring-red-900"
        />
        <span class="text-sm text-gray-700">Member</span>
      </label>
      <label class="flex items-center gap-2 cursor-pointer">
        <input
         type="radio"
         name="role"
         value="v"
         v-model="login.$state.mode"
         @change="login.setMode(login.$state.mode)"
         class="text-red-900 focus:ring-red-900"
        />
        <span class="text-sm text-gray-700">Voucher</span>
      </label>
      <label class="flex items-center gap-2 cursor-pointer">
        <input
         type="radio"
         name="role"
         value="s"
         v-model="login.$state.mode"
         @change="login.setMode(login.$state.mode)"
         class="text-red-900 focus:ring-red-900"
        />
        <span class="text-sm text-gray-700">Direct</span>
      </label>
    </div>

    <button type="submit" :disabled="loginDisabled"
     class="w-full bg-red-900 hover:bg-red-600 text-white py-2 rounded-2xl">
      Login
    </button>
  </div>

  </form>
</div>
</template>

<script setup>
import { LockClosedIcon, UserIcon } from '@heroicons/vue/24/outline';
import { ref } from 'vue';
import { useSnackbar } from '../composables/useSnackbar';
import mdfive from '../utils/mdfive';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useLoginStore } from '../stores/login';

const router = useRouter();

const auth = useAuthStore();

const login = useLoginStore();

const loginDisabled = ref(false);

const { triggerSnackbar } = useSnackbar();

const explodeMessage = function(msg) {
  return msg.split('+').map(item => item.replace(/-/g, ' ')).join(' ');
};

const decode = function (str) {
  let dcd = decodeURIComponent(str);
  const rs = dcd.split("\\");
  const chap = [];
  for (let index = 0; index < rs.length; index++) {
    if (index !== 0) {
      const vrs = parseInt(rs[index], 8);
      const hex = vrs.toString(16);
      hex.length === 1 ? chap.push(eval("'\\x0" + hex + "'")) : chap.push(eval("'\\x" + hex + "'"));
    }
  }
  return chap.join("")
};

const handleLogin = async function() {
  try {

    loginDisabled.value = true;

    const params = new URLSearchParams();

    if (login.$state.mode === 'up') {
      params.append("username", login.$state.username);
      params.append("password", login.$state.password);
    } else if (login.$state.mode === 'v') {
      params.append("username", login.$state.username);
      params.append("password", login.$state.username);
    } else if (login.$state.mode === 's') {
      if (auth.$state.unm === null || auth.$state.unm === undefined) {
        alert('Silahkan login terlebih dahulu');
        throw new Error('Silahkan login terlebih dahulu');
      }
      
      params.append("username", auth.$state.unm);
      params.append("password", auth.$state.unm);
    }
    // ambil dulu data untuk mengambil token
    const resParam = await fetch(`${import.meta.env.VITE_API_LOGIN_MIKROTIK}?var=json`, { method: 'GET'});
    const obj = await resParam.json();

    obj.chap_id = decode(obj.chap_id); //eval("'" + obj.chap_id + "'");
    obj.chap_challenge = decode(obj.chap_challenge); //eval("'" + obj.chap_challenge + "'");

    if (obj.plain_passwd == 'yes' && obj.chap_id) {
      params.set('password', mdfive.hexMD5(obj.chap_id + params.get('password') + obj.chap_challenge));
    }

    params.append('var', 'json');

    // tidak mengembalikan lagi halaman
    const resLogin = await fetch(`${import.meta.env.VITE_API_LOGIN_MIKROTIK}`, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: params.toString()});    
    if (resLogin.status === 200) {
      const objLogin = await resLogin.json();
      if (objLogin.error) { triggerSnackbar(explodeMessage(objLogin.error), 'error'); }
    }
  } catch (e) {
    console.log('err message: ', e.message);
    
    if (e instanceof TypeError && e.message.includes('NetworkError when attempting to fetch resource')) {
      router.push('/connected');
    } else {
      triggerSnackbar(e.message, 'error');
    }
  } finally { loginDisabled.value = false };
}

</script>