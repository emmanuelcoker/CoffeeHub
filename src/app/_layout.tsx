import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'
import { Provider } from 'react-redux'
import { store } from '../core/store/store'

export const queryClient = new QueryClient()

export default function Layout () {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <Stack
          screenOptions={{
            headerShown: false,
            headerStyle: {
              //   backgroundColor: '#f4511e',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold'
            }
          }}
        >
          {/* Optionally configure static options outside the route.*/}
          <Stack.Screen name='index' options={{}} /> {/* landing screen */}
          <Stack.Screen name='auth/signin' /> {/* sign in screen */}
          <Stack.Screen name='auth/signup' /> {/* sign up screen */}
          <Stack.Screen name='dashboard' />
          <Stack.Screen name='dashboard/product_detail' />{' '}
          {/* product detail screen */}
        </Stack>
      </QueryClientProvider>
    </Provider>
  )
}
