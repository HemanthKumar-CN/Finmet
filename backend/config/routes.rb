Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    resources :players, only: [:index, :create, :destroy]
    resources :matches, only: [:index, :create]
    get 'leaderboard', to: 'leaderboard#index'
  end
end
