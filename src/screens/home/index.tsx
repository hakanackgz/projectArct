import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import Button from '../../components/ui/button';
import CustomText from '../../components/ui/customText';
import { title, title2 } from '../../utils/constants';
import { function1, function2 } from '../../utils/functions';

const Home: React.FC = () => (
  <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <CustomText text={function1(8, 5)} />
    <CustomText text={function1(8, 5)} />
    <CustomText text={function1(4, 8)} />
    <CustomText text={function2(10, 5)} />
    <Text style={styles.text}> {function1(8, 5)} </Text>
    <Text style={styles.text}> {function1(8, 5)} </Text>
    <Text style={styles.text}> {function1(4, 8)} </Text>
    <Text style={styles.text}> {function2(10, 5)} </Text>
    <Button title={title} />
    <Button title={title} />
    <Button title={title} />
    <Button title={title} />
    <Button title={title} />
    <Button title={title} />
    <Button title={title} />
    <Button title={title2} />
    <View style={{ height: 20 }} />
  </ScrollView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'yellow',
  },
  content: { justifyContent: 'center', flexGrow: 1 },
  text: { fontSize: 30 },
});

export default Home;
