class Api::PlayersController < ApplicationController
  before_action :set_player, only: [:destroy]
  
  def index
    @players = Player.all.order(created_at: :desc)
    render json: @players
  end
  
  def create
    @player = Player.new(player_params)
    
    if @player.save
      render json: @player, status: :created
    else
      render json: { errors: @player.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  def destroy
    @player.destroy
    head :no_content
  end
  
  private
  
  def set_player
    @player = Player.find(params[:id])
  end
  
  def player_params
    params.require(:player).permit(:name)
  end
end
