import useUserStore from '@/hooks/use-userstore';
import { View, Text, Button } from 'react-native';

export default function Page() {
  const { setIsGuest } = useUserStore();
  return (
    <View>
      <Text>My inside page</Text>
      <Button title='Go Login' onPress={() => setIsGuest(false)}></Button>
    </View>
  );
}
