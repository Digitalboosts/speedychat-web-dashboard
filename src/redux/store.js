import { thunk } from 'redux-thunk';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // Use localStorage
import { createStore, combineReducers, applyMiddleware } from 'redux';

import { reducer as AuthReducer } from './authReducer/reducer';
import { reducer as AiChatReducer } from './aiChatReducer/reducer';
import { reducer as AiToolsReducer } from './aiToolsReducer/reducer';
import { reducer as AiAssistantReducer } from './aiAssistantReducer/reducer';
import { reducer as DiscoverReducer } from './discoverReducer/reducer';


const rootReducer = combineReducers({ AuthReducer, AiChatReducer, AiToolsReducer, AiAssistantReducer,DiscoverReducer });

const persistConfig = {
  key: 'root',
  storage, // Use localStorage here
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer, applyMiddleware(thunk));

export const persistor = persistStore(store);