import React, { useState, useEffect, useRef } from 'react';
import { Text, StyleSheet, View, TouchableOpacity } from 'react-native';
import AppColors from '../../theme/colors';

const ReflexGame: React.FC = () => {
  const [time, setTime] = useState(0);
  const [scor, setScor] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  // useRef: render'lar arasında değeri korunur ama değişince ekranı yeniden çizdirmez
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startGame = () => {
    setScor(0);
    setIsPlaying(true);
    setTime(5);
  };

  const handlePress = () => {
    if (!isPlaying) return;
    setScor(prev => prev + 1);
  };

  // Oyun başladığında sayaç çalışsın
  useEffect(() => {
    if (!isPlaying) return;
    intervalRef.current = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  // Süre bitince oyunu durdur
  useEffect(() => {
    if (time === 0) {
      setIsPlaying(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
  }, [time]);

  return (
    <View style={styles.container}>
      <View style={[styles.section, { paddingVertical: 15 }]}>
        <Text style={styles.text}>Süre: {time} sn</Text>
        <Text style={styles.text}>Skor: {scor}</Text>
      </View>
      <View style={styles.section}>
        <TouchableOpacity onPress={() => handlePress()} style={styles.pressButton}>
          <Text style={styles.pressText}>{isPlaying ? 'BAS!' : 'Oyun Kapalı'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        {!isPlaying && (
          <TouchableOpacity onPress={() => startGame()} style={styles.startButton}>
            <Text style={styles.startText}>OYUNU BAŞLAT!</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c2b51',
  },
  section: { flex: 1, alignItems: 'center' },
  text: {
    fontSize: 22,
    color: AppColors.WHITE,
    fontWeight: 'bold',
    margin: 5,
  },
  pressButton: {
    backgroundColor: AppColors.PRIMARY,
    width: '90%',
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  pressText: {
    color: AppColors.WHITE,
    fontWeight: 'bold',
    fontSize: 35,
  },
  startButton: {
    backgroundColor: '#48576a',
    width: '90%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  startText: {
    color: AppColors.WHITE,
    fontWeight: 'bold',
    fontSize: 20,
  },
});

export default ReflexGame;
