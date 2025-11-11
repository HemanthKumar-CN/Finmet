class Api::LeaderboardController < ApplicationController
  def index
    @players = Player.all.order(wins: :desc, losses: :asc)
    render json: @players
  end
end
