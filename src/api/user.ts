import axios from 'axios';
import type {RouteRecordNormalized} from 'vue-router';
import {UserState} from '@/store/modules/user/types';

export interface LoginData {
  username: string;
  password: string;
  code: string;
  uuid: string;
}

export interface LoginRes {
  token: string;
}

export function login(data: LoginData) {
  return axios.post<LoginRes>('/login', data);
}

export function logout() {
  return axios.post<LoginRes>('/logout');
}

export interface CodeImg {
  img: string;
  uuid: string;
  captchaEnabled: boolean;
}

export function getCodeImg() {
  return axios.get<CodeImg>('/captchaImage');
}

export function getUserInfo() {
  return axios.post<UserState>('/api/user/info');
}

export function getMenuList() {
  return axios.get<RouteRecordNormalized[]>('/getRouters');
}
