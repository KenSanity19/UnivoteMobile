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
    height: 230,
    paddingTop: 80,
    paddingBottom: 20,
    borderRadius: 0,
    width: '115%',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 20,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  countdownTitle: { 
    color: 'white', 
    fontWeight: 'bold', 
    textAlign: 'center',
    fontSize: 28,
    letterSpacing: 2,
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  timerBox: {
    alignItems: 'center',
    backgroundColor: 'white',
    paddingTop: 5,
    paddingRight: 15,
    paddingLeft: 15,
    paddingBottom: 5,
    borderRadius: 10,
  },
  timerText: { fontWeight: 'bold', fontSize: 20 },
  timerLabel: { fontSize: 10 },
  content: { marginVertical: 20 },
  section: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#EEE',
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

  },
  navButton: { alignItems: 'center' },
  navText: { fontSize: 12 },
  sectionsContainer: {
  alignItems: 'center',
  },
});

export default styles;
