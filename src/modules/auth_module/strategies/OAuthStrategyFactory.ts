import { BadRequestException, Injectable } from "@nestjs/common";
import { OAuthStrategy } from "./OAuthStrategy";

@Injectable()
export class OAuthStrategyFactory{
    private strategies = new Map<string,OAuthStrategy>();
    register(key:string,strategy:OAuthStrategy){
        this.strategies.set(key,strategy);
    }

    getStrategy(key:string):OAuthStrategy{
        const strategy = this.strategies.get(key)
        if(!strategy)
        {
            throw new BadRequestException("Invalid provider")
        }
        return strategy
    }
}