import * as model from '../models/movieModel.js';

export const getAll = async (req, res) => {
    try {
        const movies = await model.findAll(req.query);

        if (!movies || movies.length === 0) {
            return res.status(200).json({
                message: 'Nenhum registro encontrado.',
            });
        };

        const sortedMovies = movies.sort((a, b) => a.id - b.id);

        res.json(movies);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registros' });
    }
};

export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        const allowed_genres = ['Action', 'Drama', 'Comedy', 'Terror', 'Romance', 'Animation', 'Sci-fi', 'Thriller'];

        if (genre) {
            if (!allowed_genres.includes(genre)) {
                return res.status(400).json({
                    success: false,
                    message: `O gênero "${genre}" não é válido. Gêneros permitidos: ${allowed_genres.join(', ')}.`,
                });
            }
        }

        const movieExists = await prisma.movies.findFirst({
            where: { title: title }
        });

        if (title.trim().length < 3)
            return res.status(400).json({ error: 'O título deve ter no mínimo 3 ' })

        if (!title) return res.status(400).json({ error: 'O título é obrigatório!' });

        if (title.trim().length < 3)
            return res.status(400).json({ error: 'O título deve ter no mínimo 3 caracteres!' });

        const titleExists = await model.findAll({ title });

        if (titleExists.length > 0) {
            return res.status(409).json({
                error: `Já existe um filme cadastrado com o título "${title}".`,
            });
        }

        if (!description) return res.status(400).json({ error: 'A descrição é obrigatória!' });

        if (description.trim().length < 10)
            return res.status(400).json({ error: 'A descrição deve ter mais de 10 caracteres!' });

        if (!duration) return res.status(400).json({ error: 'A duração é obrigatória!' });

        if (duration <= 0)
            return res
                .status(400)
                .json({ error: 'A duração deve ser um número inteiro e positivo!' });

        if (duration > 300)
            return res.status(400).json({ error: 'A duração deve ser menor que 300 minutos!' });

        if (!genre) return res.status(400).json({ error: 'O gênero é obrigatório!' });

        if (rating < 0 || rating > 10)
            return res.status(400).json({ error: 'A avaliação deve ser um número entre 0 e 10!' });

        if (available != true)
            return res
                .status(400)
                .json({ error: 'Ao criar um filme, a disponibilidade deve ser verdadeira!' });

        const data = await model.create({
            title,
            description,
            duration: parseInt(duration),
            genre,
            rating: parseFloat(rating),
            available: available === 'true' || available === true,
        });

        res.status(201).json({
            message: 'Registro cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

        const { title, description, duration, genre, rating, available } = req.body;

        if (!title) return res.status(400).json({ error: 'O nome (title) é obrigatório!' });
        if (!description)
            return res.status(400).json({ error: 'A descrição (description) é obrigatória!' });
        if (!duration)
            return res.status(400).json({ error: 'A duração (duration) é obrigatória!' });
        if (!genre)
            return res.status(400).json({ error: 'O gênero (genre) é obrigatório!' });
        if (!rating) return res.status(400).json({ error: 'A avaliação (rating) é obrigatória!' });
        if (!available)
            return res.status(400).json({ error: 'O disponível (available) é obrigatório!' });

        const data = await model.create({
            title,
            description,
            duration: parseInt(duration),
            genre,
            rating: parseFloat(rating),
            category,
            available: available === undefined ? true : String(available) === 'true',
        });

        res.status(201).json({
            message: 'Registro cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o registro.' });
    }
};

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Registro não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar registro' });
    }
};

export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do movie!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Registro não encontrado para atualizar.' });
        }

        const data = await model.update(id, req.body);
        res.json({
            message: `O registro "${data.nome}" foi atualizado com sucesso!`,
            data,
        });
    } catch (error) {
        console.error('Erro ao atualizar:', error);
        res.status(500).json({ error: 'Erro ao atualizar registro' });
    }
};

export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });

        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Registro não encontrado para deletar.' });
        }

        await model.remove(id);
        res.json({
            message: `O registro "${exists.nome}" foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar registro' });
    }
};
