import { Injectable } from '@nestjs/common';

@Injectable()
export class SongsService {
    //local db
    //local array

    private readonly songs: string[] = [];

    create(song) {
        //Save the songs in the database
        this.songs.push(song);
        return this.songs;
    }
    findAll() {
        //fetch the songs from the db
        //Error comes while fetching the data from DB
        throw new Error('Error in Db whil fetching record');
        return this.songs;
    }
}
