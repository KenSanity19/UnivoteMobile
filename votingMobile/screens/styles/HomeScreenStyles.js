import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white', padding: 20 },
  headerImage: {
    width: '100%',
    height: 100,
    borderRadius: 1,
    marginBottom: 1,
    marginTop: 29,
  },
  countdownContainer: {
    backgroundColor: '#002D62',
    padding: 15,
    borderRadius: 10,
    top: 70,
  },
  countdownTitle: { color: 'white', fontWeight: 'bold', textAlign: 'center' },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  timerBox: {
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
  },
  timerText: { fontWeight: 'bold', fontSize: 16 },
  timerLabel: { fontSize: 10 },
  content: { marginVertical: 20 },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEE',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10,
    width: '80%',
    top: 180,
    left: 42,
  },
  sectionText: { fontWeight: 'bold', },
  expandedContent: {
    backgroundColor: '#f5f5f5',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    backgroundColor: '#D9D9D9',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
  sectionsContainer: {
    alignItems: 'center',
  },
});

export default styles;
