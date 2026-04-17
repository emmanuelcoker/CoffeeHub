import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Stack } from 'expo-router'

const queryClient = new QueryClient()

export default function Layout () {
  return (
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
        <Stack.Screen name='dashboard' />
        <Stack.Screen name='dashboard/product_detail' /> {/* product detail screen */}
      </Stack>
    </QueryClientProvider>
  )
}
