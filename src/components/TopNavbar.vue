<template>
    <nav class="fixed top-0 left-0 right-0 bg-white shadow-md">
        <ul class="flex justify-around items-center py-2">
                <li>
                    <RouterLink to="/" class="flex flex-col items-center text-gray-600 hover:text-blue-500">
                        <ArrowRightEndOnRectangleIcon class="w-6 h-6" />
                        <span class="text-xs">Login</span>
                    </RouterLink>
                </li>
                <li v-if="!checkToken(auth.$state.token)">
                    <RouterLink to="/signup" class="flex flex-col items-center text-gray-600 hover:text-blue-500">
                        <UserPlusIcon class="w-6 h-6" />
                        <span class="text-xs">SignUp</span>
                    </RouterLink>
                </li>
                <li v-if="checkToken(auth.$state.token)">
                    <RouterLink to="/product" class="flex flex-col items-center text-gray-600 hover:text-blue-500">
                        <CubeIcon class="w-6 h-6" />
                        <span class="text-xs">Product</span>
                    </RouterLink>
                </li>   
                <li v-if="checkToken(auth.$state.token)">
                    <RouterLink to="/recent" class="flex flex-col items-center text-gray-600 hover:text-blue-500">
                        <ClockIcon class="w-6 h-6" />
                        <span class="text-xs">Recent</span>
                    </RouterLink>
                </li>
                <li v-if="checkToken(auth.$state.token)">
                    <RouterLink to="/profile" class="flex flex-col items-center text-gray-600 hover:text-blue-500">
                        <UserIcon class="w-6 h-6" />
                        <span class="text-xs">Profile</span>
                    </RouterLink>
                </li>
            </ul>    
        </nav>
</template>

<script setup>
import { 
    ArrowRightEndOnRectangleIcon, 
    UserPlusIcon, 
    CubeIcon,
    ClockIcon,
    UserIcon 
} from '@heroicons/vue/24/outline';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();

const checkToken = function(token) {
    return token !== null;
}
</script>