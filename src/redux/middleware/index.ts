import { Middleware } from 'redux';

const exampleMiddleware: Middleware = store => next => action => {
  // Middleware logic can be added here
  return next(action);
};

export const middlewares = [exampleMiddleware];