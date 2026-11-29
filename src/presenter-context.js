import {createContext, useContext} from 'react';
export const PresenterContext = createContext({member:0,pose:0});
export const usePresenter = () => useContext(PresenterContext).member;
export const usePresenterPose = () => useContext(PresenterContext).pose;
