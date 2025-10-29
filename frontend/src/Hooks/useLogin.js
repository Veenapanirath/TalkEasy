import { toast } from 'react-hot-toast'
import { login } from '../lib/api'
import { useMutation, useQueryClient } from '@tanstack/react-query'

const useLogin = () => {
  const queryClient = useQueryClient() // ✅ Fix: initialize queryClient inside hook

  const { mutate: loginmutation, isLoading, error } = useMutation({
    mutationFn: login,
    onSuccess: () => {
      queryClient.invalidateQueries(['authUser'])
      toast.success('Login successful! 🎉')  // ✅ Success toast
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Login failed 😕")  // ✅ Error toast
    },
  })

  // ✅ Return the mutation state and function
  return { loginmutation, isLoading, error }
}

export default useLogin
