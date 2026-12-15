import { useRouter } from 'next/router';
import { signIn as signInAuth, signOut } from 'next-auth/react';
import { useMutation, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';

import { FormForgotValuesProps } from '@/components/organisms/forms/FormForgot';
import { FormLoginValuesProps } from '@/components/organisms/forms/FormLogin';
import { FormRegisterValuesProps } from '@/components/organisms/forms/FormRegister';
import { FormResetValuesProps } from '@/components/organisms/forms/FormReset';
import api from '@/service/api';
import paths from '@/utils/constants/paths.constants';

export const useAuth = () => {
  const queryClient = useQueryClient();
  const { push, query, replace } = useRouter();

  const signInMutation = useMutation(
    ({ email, password, rememberMe }: FormLoginValuesProps) =>
      signInAuth('login', {
        email,
        password,
        rememberMe,
        redirect: false,
      }),
    {
      onSuccess: (data: any) => {
        queryClient.invalidateQueries('session');
        if (data?.error) {
          toast(data.error, { type: 'error' });
        }
      },
    }
  );

  const signUpMutation = useMutation(
    ({
      email,
      password,
      username,
      name,
      bio,
      invite_code,
      confirmPassword,
    }: FormRegisterValuesProps) =>
      signInAuth('register', {
        email,
        password,
        username,
        name,
        bio,
        invite_code,
        confirmPassword,
        redirect: false,
      }),
    {
      onSuccess: (data: any) => {
        queryClient.invalidateQueries('session');

        if (data?.error) {
          toast(data.error, { type: 'error' });
        } else {
          replace(paths.home);
        }
      },
    }
  );

  const forgotMutation = useMutation(
    ({ email }: FormForgotValuesProps) =>
      api.post('/user/v2/reset/init', { email }),
    {
      onSuccess: (response: any) => {
        if (response?.data?.message) {
          toast(response.data.message, { type: 'success' });
          push(paths.forgotCode);
        }
      },
      onError: () => {
        toast('Something went wrong', { type: 'error' });
      },
    }
  );

  const resetMutation = useMutation(
    ({ password, confirmPassword }: FormResetValuesProps) =>
      api.post('/user/v2/reset', {
        password,
        confirmPassword,
        token: query.token,
      }),
    {
      onSuccess: (response: any) => {
        if (response?.data?.message) {
          toast(response.data.message, { type: 'success' });
          push(paths.login);
        }
      },
      onError: (error: any) => {
        toast(error.response.data.message, { type: 'error' });
      },
    }
  );

  const changePassword = useMutation(
    ({ newPassword, confirmPassword, oldPassword, reset }: any) =>
      api
        .post('/user/v2/account/reset-password', {
          oldPassword,
          newPassword,
          confirmPassword,
        })
        .then((response) => {
          if (response.data.result && reset) {
            reset();
          }
          return response.data;
        }),
    {
      onSuccess: (data: any) => {
        toast(data.message, { type: data.result ? 'success' : 'error' });
      },
    }
  );

  const contactUsMutation = useMutation(
    (values: any) => api.post('/login/v1/contact', values),
    {
      onSuccess: () => {
        toast('Thank you! We will back to you soon.', {
          type: 'success',
          autoClose: 5000,
        });
      },
    }
  );

  return {
    signIn: signInMutation.mutateAsync,
    signUp: signUpMutation.mutateAsync,
    forgot: forgotMutation.mutateAsync,
    reset: resetMutation.mutateAsync,
    contact: contactUsMutation.mutateAsync,
    changePassword: changePassword.mutateAsync,
    signOut,
  };
};
