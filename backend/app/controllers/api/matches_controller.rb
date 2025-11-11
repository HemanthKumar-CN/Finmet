class Api::MatchesController < ApplicationController
  def index
    @matches = Match.includes(:winner, :loser).order(played_at: :desc)
    render json: @matches.as_json(include: {
      winner: { only: [:id, :name] },
      loser: { only: [:id, :name] }
    })
  end
  
  def create
    @match = Match.new(match_params)
    
    if @match.save
      render json: @match.as_json(include: {
        winner: { only: [:id, :name] },
        loser: { only: [:id, :name] }
      }), status: :created
    else
      render json: { errors: @match.errors.full_messages }, status: :unprocessable_entity
    end
  end
  
  private
  
  def match_params
    params.require(:match).permit(:winner_id, :loser_id)
  end
end
